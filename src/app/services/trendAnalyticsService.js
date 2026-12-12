(function(){
'use strict';
angular.module('creditCardApp').service('trendAnalyticsService',['transactionDataFactory','$q',function(transactionDataFactory,$q){
const self=this;
self.getMonthlyTrends=function(userId,startDate,endDate,cardFilter){
const deferred=$q.defer();
transactionDataFactory.getHistoricalTransactions(userId,startDate,endDate).then(function(transactions){
let filtered=transactions;
if(cardFilter){
filtered=transactions.filter(t=>t.cardId===cardFilter);
}
const monthMap={};
filtered.forEach(function(txn){
const month=txn.date.substring(0,7);
if(!monthMap[month]){
monthMap[month]={month:month,totalSpend:0,cardBreakdown:{}};
}
monthMap[month].totalSpend+=txn.amount;
if(!monthMap[month].cardBreakdown[txn.cardId]){
monthMap[month].cardBreakdown[txn.cardId]={cardId:txn.cardId,cardName:txn.cardName||'Card',spendAmount:0};
}
monthMap[month].cardBreakdown[txn.cardId].spendAmount+=txn.amount;
});
const trends=Object.keys(monthMap).sort().map(function(key){
const m=monthMap[key];
m.cardBreakdown=Object.values(m.cardBreakdown);
return m;
});
deferred.resolve({userId:userId,period:startDate+' to '+endDate,trends:trends});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.getCardComparison=function(userId,startDate,endDate){
const deferred=$q.defer();
transactionDataFactory.getHistoricalTransactions(userId,startDate,endDate).then(function(transactions){
const cardMap={};
transactions.forEach(function(txn){
if(!cardMap[txn.cardId]){
cardMap[txn.cardId]={cardId:txn.cardId,cardName:txn.cardName||'Card',monthlySpends:[],totalSpend:0};
}
cardMap[txn.cardId].totalSpend+=txn.amount;
});
const comparisons=Object.values(cardMap).map(function(card){
card.averageMonthlySpend=card.totalSpend/12;
return card;
});
deferred.resolve(comparisons);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();