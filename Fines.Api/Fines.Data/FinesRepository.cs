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
            .Include(f => f.Vehicle)
            .Include(f => f.Customer);

        if (filter.FineTypes.Count > 0)
        {
            query = query.Where(f => filter.FineTypes.Contains(f.FineType));
        }

        return await query.ToListAsync();
    }
}
