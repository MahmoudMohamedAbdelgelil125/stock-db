using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StockDb.Api.Data;
using StockDb.Api.Models;

namespace StockDb.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StocksController : ControllerBase
{
    private readonly StockDbContext _context;
    private readonly ILogger<StocksController> _logger;

    public StocksController(StockDbContext context, ILogger<StocksController> logger)
    {
        _context = context;
        _logger = logger;
    }

    // GET: api/stocks
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Stock>>> GetStocks()
    {
        return await _context.Stocks.ToListAsync();
    }

    // GET: api/stocks/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Stock>> GetStock(int id)
    {
        var stock = await _context.Stocks.FindAsync(id);

        if (stock == null)
        {
            return NotFound();
        }

        return stock;
    }

    // POST: api/stocks
    [HttpPost]
    public async Task<ActionResult<Stock>> CreateStock(Stock stock)
    {
        stock.LastUpdated = DateTime.UtcNow;
        _context.Stocks.Add(stock);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetStock), new { id = stock.Id }, stock);
    }

    // PUT: api/stocks/5
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateStock(int id, Stock stock)
    {
        if (id != stock.Id)
        {
            return BadRequest();
        }

        stock.LastUpdated = DateTime.UtcNow;
        _context.Entry(stock).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!StockExists(id))
            {
                return NotFound();
            }
            throw;
        }

        return NoContent();
    }

    // DELETE: api/stocks/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteStock(int id)
    {
        var stock = await _context.Stocks.FindAsync(id);
        if (stock == null)
        {
            return NotFound();
        }

        _context.Stocks.Remove(stock);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool StockExists(int id)
    {
        return _context.Stocks.Any(e => e.Id == id);
    }
}

