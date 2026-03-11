namespace Shiron.HonamiSystem.Server.DTOs;

public record PostRegisterUserDTO(
    string Email,
    string Password,
    string Name
);

public record PostLoginUserDTO(
    string Username,
    string Password,
    bool RememberMe = false
);
