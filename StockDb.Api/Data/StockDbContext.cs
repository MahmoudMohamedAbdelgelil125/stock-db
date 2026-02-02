using Microsoft.EntityFrameworkCore;
using StockDb.Api.Models;

namespace StockDb.Api.Data;

public class StockDbContext : DbContext
{
    public StockDbContext(DbContextOptions<StockDbContext> options) : base(options)
    {
    }

    public DbSet<Stock> Stocks { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Stock>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Symbol).IsRequired().HasMaxLength(10);
            entity.Property(e => e.CompanyName).IsRequired().HasMaxLength(200);
            entity.Property(e => e.Price).HasColumnType("decimal(18,2)");
            entity.HasIndex(e => e.Symbol).IsUnique();
        });

        // Seed initial data
        modelBuilder.Entity<Stock>().HasData(
            new Stock { Id = 1, Symbol = "AAPL", CompanyName = "Apple Inc.", Price = 175.50m, Quantity = 100, LastUpdated = DateTime.UtcNow },
            new Stock { Id = 2, Symbol = "MSFT", CompanyName = "Microsoft Corporation", Price = 380.25m, Quantity = 50, LastUpdated = DateTime.UtcNow },
            new Stock { Id = 3, Symbol = "GOOGL", CompanyName = "Alphabet Inc.", Price = 140.75m, Quantity = 75, LastUpdated = DateTime.UtcNow }
        );
    }
}

