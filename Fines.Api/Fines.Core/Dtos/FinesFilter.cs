using Fines.Core.Enums;

namespace Fines.Core.Dtos;

// Optional filters for the fines list. A null property means "don't filter on this".
public class FinesFilter
{
    public FineType? FineType { get; set; }
}
