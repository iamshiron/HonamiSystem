using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Identity;

namespace Shiron.HonamiSystem.DB.Schema;

public class User : IdentityUser<Guid> {
    [MaxLength(32)] public required string DisplayName { get; init; }
    [MaxLength(32)] public override string? UserName { get; set; }
}
