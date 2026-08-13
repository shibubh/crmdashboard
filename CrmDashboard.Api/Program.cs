var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddOpenApi();

// Allow the Vite dev frontend origin.
const string FrontendCorsPolicy = "Frontend";
builder.Services.AddCors(options =>
{
    options.AddPolicy(name: FrontendCorsPolicy, policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseCors(FrontendCorsPolicy);

// Sample CRM dashboard data
var kpiData = new KpiSummary
{
    TotalRevenue = 1_245_800,
    ActiveLeads = 342,
    TotalCustomers = 1_856,
    ConversionRate = 24.6,
    Currency = "USD"
};

var monthlyTrend = new List<MonthlyRevenue>
{
    new() { Month = "Jan", Revenue = 92000 },
    new() { Month = "Feb", Revenue = 104000 },
    new() { Month = "Mar", Revenue = 98000 },
    new() { Month = "Apr", Revenue = 118000 },
    new() { Month = "May", Revenue = 132000 },
    new() { Month = "Jun", Revenue = 145000 },
    new() { Month = "Jul", Revenue = 138000 },
    new() { Month = "Aug", Revenue = 156000 },
    new() { Month = "Sep", Revenue = 168000 },
    new() { Month = "Oct", Revenue = 174000 },
    new() { Month = "Nov", Revenue = 182000 },
    new() { Month = "Dec", Revenue = 195800 }
};

var pipeline = new List<PipelineStage>
{
    new() { Stage = "Prospecting", Value = 420000, Count = 120 },
    new() { Stage = "Qualification", Value = 310000, Count = 78 },
    new() { Stage = "Proposal", Value = 215000, Count = 45 },
    new() { Stage = "Negotiation", Value = 140000, Count = 28 },
    new() { Stage = "Closed Won", Value = 160800, Count = 18 }
};

var revenueVsTarget = new List<RevenueVsTarget>
{
    new() { Month = "Jan", Revenue = 92000, Target = 90000 },
    new() { Month = "Feb", Revenue = 104000, Target = 100000 },
    new() { Month = "Mar", Revenue = 98000, Target = 105000 },
    new() { Month = "Apr", Revenue = 118000, Target = 110000 },
    new() { Month = "May", Revenue = 132000, Target = 120000 },
    new() { Month = "Jun", Revenue = 145000, Target = 135000 },
    new() { Month = "Jul", Revenue = 138000, Target = 140000 },
    new() { Month = "Aug", Revenue = 156000, Target = 150000 },
    new() { Month = "Sep", Revenue = 168000, Target = 160000 },
    new() { Month = "Oct", Revenue = 174000, Target = 170000 },
    new() { Month = "Nov", Revenue = 182000, Target = 180000 },
    new() { Month = "Dec", Revenue = 195800, Target = 190000 }
};

var recentActivities = new List<RecentActivity>
{
    new() { Id = 1, Type = "deal_won", Description = "Closed Acme Corp deal for $45,000", Timestamp = DateTime.UtcNow.AddHours(-2), User = "Alice Johnson" },
    new() { Id = 2, Type = "lead_added", Description = "Added 12 new leads from Tech Expo", Timestamp = DateTime.UtcNow.AddHours(-4), User = "Mark Smith" },
    new() { Id = 3, Type = "meeting", Description = "Discovery call with Globex Systems", Timestamp = DateTime.UtcNow.AddHours(-6), User = "Sarah Lee" },
    new() { Id = 4, Type = "task_completed", Description = "Follow-up emails sent to warm leads", Timestamp = DateTime.UtcNow.AddHours(-8), User = "David Kim" },
    new() { Id = 5, Type = "deal_won", Description = "Renewed $28,000 subscription with Initech", Timestamp = DateTime.UtcNow.AddHours(-12), User = "Alice Johnson" }
};

app.MapGet("/api/dashboard/metrics", () => Results.Ok(kpiData))
   .WithName("GetDashboardMetrics");

app.MapGet("/api/dashboard/kpi", () => Results.Ok(kpiData))
   .WithName("GetDashboardKpi");

app.MapGet("/api/dashboard/revenue", () => Results.Ok(monthlyTrend))
   .WithName("GetRevenueTrend");

app.MapGet("/api/dashboard/revenue-trend", () => Results.Ok(monthlyTrend))
   .WithName("GetRevenueTrendLegacy");

app.MapGet("/api/dashboard/pipeline", () => Results.Ok(pipeline))
   .WithName("GetSalesPipeline");

app.MapGet("/api/pipeline", () => Results.Ok(pipeline))
   .WithName("GetPipeline");

app.MapGet("/api/pipeline/summary", () =>
{
    var totalValue = pipeline.Sum(p => p.Value);
    var totalDeals = pipeline.Sum(p => p.Count);
    var weights = new Dictionary<string, double>
    {
        ["Prospecting"] = 0.2,
        ["Qualification"] = 0.4,
        ["Proposal"] = 0.6,
        ["Negotiation"] = 0.8,
        ["Closed Won"] = 1.0
    };
    var weightedValue = pipeline.Sum(p => (double)p.Value * weights.GetValueOrDefault(p.Stage, 0.5));
    return Results.Ok(new PipelineSummary
    {
        TotalValue = totalValue,
        TotalDeals = totalDeals,
        WeightedValue = (int)weightedValue,
        AverageDealSize = totalDeals == 0 ? 0 : totalValue / totalDeals,
        Currency = "USD"
    });
})
.WithName("GetPipelineSummary");

app.MapGet("/api/dashboard/revenue-vs-target", () => Results.Ok(revenueVsTarget))
   .WithName("GetRevenueVsTarget");

app.MapGet("/api/dashboard/activities", () => Results.Ok(recentActivities))
   .WithName("GetRecentActivities");

app.MapGet("/api/dashboard", () => Results.Ok(new DashboardData
{
    Kpi = kpiData,
    RevenueTrend = monthlyTrend,
    Pipeline = pipeline,
    RevenueVsTarget = revenueVsTarget,
    RecentActivities = recentActivities
}))
.WithName("GetDashboard");

var customers = new List<Customer>
{
    new() { Id = 1, Name = "Alice Johnson", Company = "Acme Corp", Email = "alice@acme.com", Phone = "+1-555-0101", Status = "active", LifetimeValue = 124000, LastContactDate = DateTime.UtcNow.AddDays(-2), Owner = "Shibu" },
    new() { Id = 2, Name = "Mark Smith", Company = "Globex Systems", Email = "mark@globex.com", Phone = "+1-555-0102", Status = "prospect", LifetimeValue = 0, LastContactDate = DateTime.UtcNow.AddDays(-5), Owner = "Shibu" },
    new() { Id = 3, Name = "Sarah Lee", Company = "Initech", Email = "sarah@initech.com", Phone = "+1-555-0103", Status = "active", LifetimeValue = 86000, LastContactDate = DateTime.UtcNow.AddDays(-1), Owner = "Alice" },
    new() { Id = 4, Name = "David Kim", Company = "Umbrella Corp", Email = "david@umbrella.com", Phone = "+1-555-0104", Status = "inactive", LifetimeValue = 42000, LastContactDate = DateTime.UtcNow.AddDays(-30), Owner = "Mark" },
    new() { Id = 5, Name = "Emily Chen", Company = "Stark Industries", Email = "emily@stark.com", Phone = "+1-555-0105", Status = "active", LifetimeValue = 250000, LastContactDate = DateTime.UtcNow.AddHours(-12), Owner = "Shibu" },
    new() { Id = 6, Name = "Robert Brown", Company = "Wayne Enterprises", Email = "robert@wayne.com", Phone = "+1-555-0106", Status = "churned", LifetimeValue = 18000, LastContactDate = DateTime.UtcNow.AddDays(-90), Owner = "Sarah" },
    new() { Id = 7, Name = "Linda Martinez", Company = "Cyberdyne", Email = "linda@cyberdyne.com", Phone = "+1-555-0107", Status = "prospect", LifetimeValue = 0, LastContactDate = DateTime.UtcNow.AddDays(-8), Owner = "David" },
    new() { Id = 8, Name = "James Wilson", Company = "Massive Dynamic", Email = "james@massive.com", Phone = "+1-555-0108", Status = "active", LifetimeValue = 54000, LastContactDate = DateTime.UtcNow.AddDays(-3), Owner = "Shibu" }
};

app.MapGet("/api/customers", () => Results.Ok(customers))
   .WithName("GetCustomers");

app.MapGet("/api/customers/summary", () =>
{
    var active = customers.Count(c => c.Status == "active");
    var inactive = customers.Count(c => c.Status == "inactive");
    var prospects = customers.Count(c => c.Status == "prospect");
    var churned = customers.Count(c => c.Status == "churned");
    return Results.Ok(new CustomerSummary
    {
        TotalCustomers = customers.Count,
        ActiveCustomers = active,
        InactiveCustomers = inactive,
        Prospects = prospects,
        ChurnedCustomers = churned,
        TotalLifetimeValue = customers.Sum(c => c.LifetimeValue),
        Currency = "USD"
    });
})
.WithName("GetCustomerSummary");

var leads = new List<Lead>
{
    new() { Id = 1, Name = "Tom Anderson", Company = "Acme Corp", Email = "tom@acme.com", Phone = "+1-555-0201", Status = "qualified", Source = "Website", EstimatedValue = 45000, CreatedDate = DateTime.UtcNow.AddDays(-2), Owner = "Shibu" },
    new() { Id = 2, Name = "Lisa Wong", Company = "Globex Systems", Email = "lisa@globex.com", Phone = "+1-555-0202", Status = "contacted", Source = "Referral", EstimatedValue = 32000, CreatedDate = DateTime.UtcNow.AddDays(-5), Owner = "Alice" },
    new() { Id = 3, Name = "Michael Ross", Company = "Initech", Email = "michael@initech.com", Phone = "+1-555-0203", Status = "new", Source = "LinkedIn", EstimatedValue = 18000, CreatedDate = DateTime.UtcNow.AddHours(-12), Owner = "Mark" },
    new() { Id = 4, Name = "Rachel Green", Company = "Umbrella Corp", Email = "rachel@umbrella.com", Phone = "+1-555-0204", Status = "converted", Source = "Email Campaign", EstimatedValue = 67000, CreatedDate = DateTime.UtcNow.AddDays(-14), Owner = "Shibu" },
    new() { Id = 5, Name = "Donna Paulsen", Company = "Stark Industries", Email = "donna@stark.com", Phone = "+1-555-0205", Status = "unqualified", Source = "Trade Show", EstimatedValue = 12000, CreatedDate = DateTime.UtcNow.AddDays(-20), Owner = "Sarah" },
    new() { Id = 6, Name = "Harvey Specter", Company = "Wayne Enterprises", Email = "harvey@wayne.com", Phone = "+1-555-0206", Status = "qualified", Source = "Website", EstimatedValue = 89000, CreatedDate = DateTime.UtcNow.AddDays(-3), Owner = "David" },
    new() { Id = 7, Name = "Mike Ross", Company = "Cyberdyne", Email = "mike@cyberdyne.com", Phone = "+1-555-0207", Status = "contacted", Source = "Referral", EstimatedValue = 24000, CreatedDate = DateTime.UtcNow.AddDays(-7), Owner = "Shibu" },
    new() { Id = 8, Name = "Jessica Pearson", Company = "Massive Dynamic", Email = "jessica@massive.com", Phone = "+1-555-0208", Status = "new", Source = "LinkedIn", EstimatedValue = 56000, CreatedDate = DateTime.UtcNow.AddHours(-36), Owner = "Alice" }
};

app.MapGet("/api/leads", () => Results.Ok(leads))
   .WithName("GetLeads");

app.MapGet("/api/leads/summary", () =>
{
    var newLeads = leads.Count(l => l.Status == "new");
    var contacted = leads.Count(l => l.Status == "contacted");
    var qualified = leads.Count(l => l.Status == "qualified");
    var converted = leads.Count(l => l.Status == "converted");
    var unqualified = leads.Count(l => l.Status == "unqualified");
    return Results.Ok(new LeadSummary
    {
        TotalLeads = leads.Count,
        NewLeads = newLeads,
        ContactedLeads = contacted,
        QualifiedLeads = qualified,
        ConvertedLeads = converted,
        UnqualifiedLeads = unqualified,
        TotalEstimatedValue = leads.Sum(l => l.EstimatedValue),
        Currency = "USD"
    });
})
.WithName("GetLeadSummary");

app.Run();

record KpiSummary
{
    public decimal TotalRevenue { get; init; }
    public int ActiveLeads { get; init; }
    public int TotalCustomers { get; init; }
    public double ConversionRate { get; init; }
    public string Currency { get; init; } = "USD";
}

record MonthlyRevenue
{
    public string Month { get; init; } = string.Empty;
    public decimal Revenue { get; init; }
}

record PipelineStage
{
    public string Stage { get; init; } = string.Empty;
    public decimal Value { get; init; }
    public int Count { get; init; }
}

record RecentActivity
{
    public int Id { get; init; }
    public string Type { get; init; } = string.Empty;
    public string Description { get; init; } = string.Empty;
    public DateTime Timestamp { get; init; }
    public string User { get; init; } = string.Empty;
}

record RevenueVsTarget
{
    public string Month { get; init; } = string.Empty;
    public decimal Revenue { get; init; }
    public decimal Target { get; init; }
}

record Customer
{
    public int Id { get; init; }
    public string Name { get; init; } = string.Empty;
    public string Company { get; init; } = string.Empty;
    public string Email { get; init; } = string.Empty;
    public string Phone { get; init; } = string.Empty;
    public string Status { get; init; } = string.Empty;
    public decimal LifetimeValue { get; init; }
    public DateTime LastContactDate { get; init; }
    public string Owner { get; init; } = string.Empty;
}

record CustomerSummary
{
    public int TotalCustomers { get; init; }
    public int ActiveCustomers { get; init; }
    public int InactiveCustomers { get; init; }
    public int Prospects { get; init; }
    public int ChurnedCustomers { get; init; }
    public decimal TotalLifetimeValue { get; init; }
    public string Currency { get; init; } = "USD";
}

record DashboardData
{
    public KpiSummary Kpi { get; init; } = new();
    public List<MonthlyRevenue> RevenueTrend { get; init; } = new();
    public List<PipelineStage> Pipeline { get; init; } = new();
    public List<RevenueVsTarget> RevenueVsTarget { get; init; } = new();
    public List<RecentActivity> RecentActivities { get; init; } = new();
}

record Lead
{
    public int Id { get; init; }
    public string Name { get; init; } = string.Empty;
    public string Company { get; init; } = string.Empty;
    public string Email { get; init; } = string.Empty;
    public string Phone { get; init; } = string.Empty;
    public string Status { get; init; } = string.Empty;
    public string Source { get; init; } = string.Empty;
    public decimal EstimatedValue { get; init; }
    public DateTime CreatedDate { get; init; }
    public string Owner { get; init; } = string.Empty;
}

record PipelineSummary
{
    public decimal TotalValue { get; init; }
    public int TotalDeals { get; init; }
    public decimal WeightedValue { get; init; }
    public decimal AverageDealSize { get; init; }
    public string Currency { get; init; } = "USD";
}

record LeadSummary
{
    public int TotalLeads { get; init; }
    public int NewLeads { get; init; }
    public int ContactedLeads { get; init; }
    public int QualifiedLeads { get; init; }
    public int ConvertedLeads { get; init; }
    public int UnqualifiedLeads { get; init; }
    public decimal TotalEstimatedValue { get; init; }
    public string Currency { get; init; } = "USD";
}
