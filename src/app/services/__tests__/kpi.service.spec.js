describe('KpiService', function() {
  var KpiService;

  beforeEach(module('creditDashboardModule'));

  beforeEach(inject(function(_KpiService_) {
    KpiService = _KpiService_;
  }));

  it('should return default KPI summary when cards array is empty or undefined', function() {
    var resultWithUndefined = KpiService.computePortfolioKpis(undefined, []);
    var resultWithEmpty = KpiService.computePortfolioKpis([], []);

    var expectedSummary = {
      totalLimit: 0,
      totalAvailableCredit: 0,
      totalOutstandingAmount: 0,
      monthlySpendByCard: {},
      monthlySpendTotal: 0
    };

    expect(resultWithUndefined).toEqual(expectedSummary);
    expect(resultWithEmpty).toEqual(expectedSummary);
  });

  it('should compute totals for limits, available credit, and outstanding amounts when cards are provided', function() {
    var cards = [
      { id: 1, limit: 1000, availableCredit: 400 },
      { id: 2, limit: 2000, availableCredit: 1500 },
      { id: 3, limit: null, availableCredit: null }
    ];

    var summary = KpiService.computePortfolioKpis(cards, []);

    expect(summary.totalLimit).toBe(3000);
    expect(summary.totalAvailableCredit).toBe(1900);
    var expectedOutstanding = (1000 - 400) + (2000 - 1500) + (0 - 0);
    expect(summary.totalOutstandingAmount).toBe(expectedOutstanding);
    expect(summary.monthlySpendByCard).toEqual({});
    expect(summary.monthlySpendTotal).toBe(0);
  });

  it('should aggregate monthly spend only for debit and purchase transactions by card and total', function() {
    var cards = [
      { id: 'cardA', limit: 1000, availableCredit: 900 },
      { id: 'cardB', limit: 2000, availableCredit: 1800 }
    ];

    var transactions = [
      { cardId: 'cardA', txnType: 'debit', amount: 50 },
      { cardId: 'cardA', txnType: 'purchase', amount: 100 },
      { cardId: 'cardA', txnType: 'credit', amount: 200 },
      { cardId: 'cardB', txnType: 'purchase', amount: 300 },
      { cardId: 'cardB', txnType: 'debit', amount: null },
      { cardId: 'cardC', txnType: 'debit', amount: 25 }
    ];

    var summary = KpiService.computePortfolioKpis(cards, transactions);

    expect(summary.monthlySpendByCard['cardA']).toBe(150);
    expect(summary.monthlySpendByCard['cardB']).toBe(300);
    expect(summary.monthlySpendByCard['cardC']).toBe(25);
    expect(summary.monthlySpendTotal).toBe(475);
  });

  it('should handle missing transactions gracefully and still compute KPI summary from cards', function() {
    var cards = [
      { id: 1, limit: 5000, availableCredit: 2500 }
    ];
    var summaryNoTransactions = KpiService.computePortfolioKpis(cards, null);

    expect(summaryNoTransactions.totalLimit).toBe(5000);
    expect(summaryNoTransactions.totalAvailableCredit).toBe(2500);
    expect(summaryNoTransactions.totalOutstandingAmount).toBe(2500);
    expect(summaryNoTransactions.monthlySpendByCard).toEqual({});
    expect(summaryNoTransactions.monthlySpendTotal).toBe(0);
  });
});
/*
Test Documentation:
- Test Name: KpiService default summary
- Purpose: Verify computePortfolioKpis returns the default KPI summary when no cards are provided.
- Scenario: Call computePortfolioKpis(undefined, []) and computePortfolioKpis([], []).
- Expected Result: All aggregate values are zero and monthlySpend structures are empty.
*/
/*
Test Documentation:
- Test Name: KpiService card aggregates
- Purpose: Validate computation of totalLimit, totalAvailableCredit, and totalOutstandingAmount from card data.
- Scenario: Provide a non-empty cards array and no transactions.
- Expected Result: Sums of limits and available credit are correctly calculated and outstanding is limit - availableCredit per card.
*/
/*
Test Documentation:
- Test Name: KpiService transaction spend calculations
- Purpose: Ensure transactions of type debit and purchase are aggregated per card and overall, while other types are ignored.
- Scenario: Provide cards and a mixed transactions array containing debit, purchase, credit and null amounts.
- Expected Result: monthlySpendByCard and monthlySpendTotal reflect only debit/purchase amounts, treating null amounts as zero.
*/
/*
Test Documentation:
- Test Name: KpiService with null transactions
- Purpose: Confirm computePortfolioKpis handles missing transactions without errors and still returns card-based KPIs.
- Scenario: Pass a valid cards array and null for transactions.
- Expected Result: Card aggregates are computed correctly and spend-related fields remain zero/empty.
*/
/*
Coverage Report:
- Functions tested: computePortfolioKpis
- Scenarios covered: no cards, cards without transactions, cards with complex transaction mix, null transactions input
- Uncovered scenarios: Extremely large datasets (performance aspects are not covered, but logical branches are fully exercised).
*/