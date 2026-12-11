(function() {
'use strict';
angular.module('creditCardApp').service('analyticsService', ['$q', 'apiService', function($q, apiService) {
const mockTrends = [
{month: '2023-02', totalSpend: 3200, cardBreakdown: [{cardId: 'C001', cardName: 'Platinum Rewards', amount: 1500, transactionCount: 15}, {cardId: 'C002', cardName: 'Travel Elite', amount: 1000, transactionCount: 10}, {cardId: 'C003', cardName: 'Cashback Plus', amount: 700, transactionCount: 8}]},
{month: '2023-03', totalSpend: 3800, cardBreakdown: [{cardId: 'C001', cardName: 'Platinum Rewards', amount: 1800, transactionCount: 18}, {cardId: 'C002', cardName: 'Travel Elite', amount: 1200, transactionCount: 12}, {cardId: 'C003', cardName: 'Cashback Plus', amount: 800, transactionCount: 9}]},
{month: '2023-04', totalSpend: 4100, cardBreakdown: [{cardId: 'C001', cardName: 'Platinum Rewards', amount: 2000, transactionCount: 20}, {cardId: 'C002', cardName: 'Travel Elite', amount: 1300, transactionCount: 13}, {cardId: 'C003', cardName: 'Cashback Plus', amount: 800, transactionCount: 10}]},
{month: '2023-05', totalSpend: 3500, cardBreakdown: [{cardId: 'C001', cardName: 'Platinum Rewards', amount: 1600, transactionCount: 16}, {cardId: 'C002', cardName: 'Travel Elite', amount: 1100, transactionCount: 11}, {cardId: 'C003', cardName: 'Cashback Plus', amount: 800, transactionCount: 9}]},
{month: '2023-06', totalSpend: 4500, cardBreakdown: [{cardId: 'C001', cardName: 'Platinum Rewards', amount: 2200, transactionCount: 22}, {cardId: 'C002', cardName: 'Travel Elite', amount: 1500, transactionCount: 15}, {cardId: 'C003', cardName: 'Cashback Plus', amount: 800, transactionCount: 10}]},
{month: '2023-07', totalSpend: 4200, cardBreakdown: [{cardId: 'C001', cardName: 'Platinum Rewards', amount: 2000, transactionCount: 20}, {cardId: 'C002', cardName: 'Travel Elite', amount: 1400, transactionCount: 14}, {cardId: 'C003', cardName: 'Cashback Plus', amount: 800, transactionCount: 9}]},
{month: '2023-08', totalSpend: 3900, cardBreakdown: [{cardId: 'C001', cardName: 'Platinum Rewards', amount: 1800, transactionCount: 18}, {cardId: 'C002', cardName: 'Travel Elite', amount: 1300, transactionCount: 13}, {cardId: 'C003', cardName: 'Cashback Plus', amount: 800, transactionCount: 10}]},
{month: '2023-09', totalSpend: 4300, cardBreakdown: [{cardId: 'C001', cardName: 'Platinum Rewards', amount: 2100, transactionCount: 21}, {cardId: 'C002', cardName: 'Travel Elite', amount: 1400, transactionCount: 14}, {cardId: 'C003', cardName: 'Cashback Plus', amount: 800, transactionCount: 9}]},
{month: '2023-10', totalSpend: 4000, cardBreakdown: [{cardId: 'C001', cardName: 'Platinum Rewards', amount: 1900, transactionCount: 19}, {cardId: 'C002', cardName: 'Travel Elite', amount: 1300, transactionCount: 13}, {cardId: 'C003', cardName: 'Cashback Plus', amount: 800, transactionCount: 10}]},
{month: '2023-11', totalSpend: 4600, cardBreakdown: [{cardId: 'C001', cardName: 'Platinum Rewards', amount: 2300, transactionCount: 23}, {cardId: 'C002', cardName: 'Travel Elite', amount: 1500, transactionCount: 15}, {cardId: 'C003', cardName: 'Cashback Plus', amount: 800, transactionCount: 9}]},
{month: '2023-12', totalSpend: 5200, cardBreakdown: [{cardId: 'C001', cardName: 'Platinum Rewards', amount: 2600, transactionCount: 26}, {cardId: 'C002', cardName: 'Travel Elite', amount: 1800, transactionCount: 18}, {cardId: 'C003', cardName: 'Cashback Plus', amount: 800, transactionCount: 10}]},
{month: '2024-01', totalSpend: 4250, cardBreakdown: [{cardId: 'C001', cardName: 'Platinum Rewards', amount: 2000, transactionCount: 20}, {cardId: 'C002', cardName: 'Travel Elite', amount: 1400, transactionCount: 14}, {cardId: 'C003', cardName: 'Cashback Plus', amount: 850, transactionCount: 10}]}
];
let cache = {};
this.getMonthlyTrends = function(months) {
const cacheKey = 'trends_' + months;
if (cache[cacheKey]) {
return $q.resolve(cache[cacheKey]);
}
return apiService.get('/analytics/monthly-trends', {months: months}).then(function(data) {
cache[cacheKey] = data;
return data;
}).catch(function() {
const data = mockTrends.slice(-months);
cache[cacheKey] = data;
return $q.resolve(data);
});
};
}]);
})();