using Fines.Core.Dtos;
using Fines.Data.Models;
using Microsoft.EntityFrameworkCore;

namespace Fines.Data;

public class FinesRepository : IFinesRepository
{
    private readonly FinesDbContext _context;

    public FinesRepository(FinesDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<FinesEntity>> GetAllFinesAsync(FinesFilter filter)
    {
        IQueryable<FinesEntity> query = _context.Fines
            .AsNoTracking()
            .Include(f => f.Vehicle)
            .Include(f => f.Customer);

        if (filter.FineTypes.Count > 0)
        {
            query = query.Where(f => filter.FineTypes.Contains(f.FineType));
        }

        if (filter.FineDates.Count > 0)
        {
            // Compare the date part only, so a fine issued at any time on a chosen day matches
            var fineDates = filter.FineDates
                .Select(d => d.ToDateTime(TimeOnly.MinValue))
                .ToList();

            query = query.Where(f => fineDates.Contains(f.FineDate.Date));
        }

        if (!string.IsNullOrWhiteSpace(filter.VehicleRegNo))
        {
            // Case-insensitive "contains", so "abc" finds "ABC123"
            var vehicleRegNo = filter.VehicleRegNo.Trim().ToLower();

            query = query.Where(f => f.Vehicle.RegistrationNumber.ToLower().Contains(vehicleRegNo));
        }

        return await query.ToListAsync();
    }
}
