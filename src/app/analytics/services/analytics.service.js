(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsService',['CategoryDataFactory','CreditCardDataFactory','$q',function(CategoryDataFactory,CreditCardDataFactory,$q){
var vm=this;
vm.getAnalyticsData=function(userId,dateRange){
var deferred=$q.defer();
$q.all([
CategoryDataFactory.fetchCategorizedTransactions(userId,dateRange),
CreditCardDataFactory.fetchCreditCards(userId)
]).then(function(results){
var transactions=results[0];
var cards=results[1];
var monthlyTrends=vm.aggregateByMonth(transactions);
var cardWiseSpends=vm.aggregateByCard(transactions,cards);
var overallCategorySpends=vm.aggregateByCategory(transactions);
deferred.resolve({
monthlyTrends:monthlyTrends,
cardWiseSpends:cardWiseSpends,
overallCategorySpends:overallCategorySpends,
dateRange:dateRange
});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.aggregateByMonth=function(transactions){
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.transactionDate);
var monthKey=date.getFullYear()+'-'+(''+(date.getMonth()+1)).padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthMap[monthKey].totalSpend+=txn.amount;
if(!monthMap[monthKey].categoryBreakdown[txn.category]){
monthMap[monthKey].categoryBreakdown[txn.category]={category:txn.category,amount:0,transactionCount:0};
}
monthMap[monthKey].categoryBreakdown[txn.category].amount+=txn.amount;
monthMap[monthKey].categoryBreakdown[txn.category].transactionCount++;
});
var monthlyTrends=Object.keys(monthMap).sort().map(function(key){
var trend=monthMap[key];
trend.categoryBreakdown=Object.values(trend.categoryBreakdown);
return trend;
});
return monthlyTrends;
};
vm.aggregateByCard=function(transactions,cards){
var cardMap={};
cards.forEach(function(card){
cardMap[card.cardId]={cardId:card.cardId,cardName:card.cardType+' '+card.cardNumber,totalSpend:0,categoryBreakdown:{}};
});
transactions.forEach(function(txn){
if(cardMap[txn.cardId]){
cardMap[txn.cardId].totalSpend+=txn.amount;
if(!cardMap[txn.cardId].categoryBreakdown[txn.category]){
cardMap[txn.cardId].categoryBreakdown[txn.category]={category:txn.category,amount:0,transactionCount:0};
}
cardMap[txn.cardId].categoryBreakdown[txn.category].amount+=txn.amount;
cardMap[txn.cardId].categoryBreakdown[txn.category].transactionCount++;
}
});
var cardWiseSpends=Object.values(cardMap).map(function(card){
card.categoryBreakdown=Object.values(card.categoryBreakdown);
return card;
});
return cardWiseSpends;
};
vm.aggregateByCategory=function(transactions){
var categoryMap={};
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,amount:0,transactionCount:0};
}
categoryMap[txn.category].amount+=txn.amount;
categoryMap[txn.category].transactionCount++;
});
return Object.values(categoryMap);
};
}]);
})();