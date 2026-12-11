using Fines.Core.Enums;

namespace Fines.Core.Dtos;

// Optional filters for the fines list. An empty property means "don't filter on this".
public class FinesFilter
{
    public List<FineType> FineTypes { get; set; } = [];
    public List<DateOnly> FineDates { get; set; } = [];
    public string? VehicleRegNo { get; set; }
}
