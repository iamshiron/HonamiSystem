using System.Security.Claims;
using Microsoft.AspNetCore.Identity;
using Shiron.HonamiSystem.DB.Schema;
using Shiron.HonamiSystem.Server.DTOs;

namespace Shiron.HonamiSystem.Server.Endpoints;

public static class AuthEndpoints {
    public static IEndpointRouteBuilder MapAuthEndpoints(this IEndpointRouteBuilder app) {
        var authGroup = app.MapGroup("/auth");

        authGroup.MapPost("/register", async (PostRegisterUserDTO request, UserManager<User> userManager) => {
            var user = new User {
                UserName = request.Name.ToLower(),
                DisplayName = request.Name,
                Email = request.Email
            };

            var result = await userManager.CreateAsync(user, request.Password);
            if (result.Succeeded) {
                return Results.Ok(new { Message = "User registered successfully" });
            }

            var errors = result.Errors.Select(e => e.Description);
            return Results.BadRequest(new { Errors = errors });
        });
        authGroup.MapPost("/login", async (PostLoginUserDTO request, SignInManager<User> signInManager) => {
            var result = await signInManager.PasswordSignInAsync(
                request.Username,
                request.Password,
                request.RememberMe,
                false
            );

            if (result.Succeeded) {
                return Results.Ok(new { Message = "Login successful." });
            }

            return Results.Unauthorized();
        });
        authGroup.MapPost("/logout", async (SignInManager<User> signInManager) => {
            await signInManager.SignOutAsync();
            return Results.Ok(new { Message = "Logged out successfully." });
        }).RequireAuthorization();

        authGroup.MapGet("/me", async (ClaimsPrincipal userClaims, UserManager<User> userManager) => {
            var dbUser = await userManager.GetUserAsync(userClaims);

            if (dbUser == null) {
                return Results.Unauthorized();
            }

            return Results.Ok(new {
                Id = dbUser.Id,
                Handle = dbUser.UserName,
                DisplayName = dbUser.DisplayName,
                Email = dbUser.Email
            });
        }).RequireAuthorization();

        return app;
    }
}
