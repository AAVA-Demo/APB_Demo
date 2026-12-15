(function(){
'use strict';
angular.module('creditCardApp')
.service('AnalyticsService',['TransactionDataService','CategoryMapperFactory','$q',function(TransactionDataService,CategoryMapperFactory,$q){
var self=this;
self.loadAnalyticsData=function(filters){
return TransactionDataService.getTransactions(filters).then(function(response){
var transactions=response.transactions||[];
var categorized=CategoryMapperFactory.categorizeTransactions(transactions);
var categoryData=self.calculateCategorySpend(categorized);
var trendData=self.calculateMonthlyTrends(categorized);
var cardData=self.calculateCardWiseSpend(categorized);
return{categoryData:categoryData,trendData:trendData,cardData:cardData};
},function(error){
return $q.reject(error);
});
};
self.calculateCategorySpend=function(transactions){
var categoryMap={};
var total=0;
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,totalSpend:0,transactionCount:0};
}
categoryMap[txn.category].totalSpend+=txn.amount;
categoryMap[txn.category].transactionCount++;
total+=txn.amount;
});
var categories=Object.keys(categoryMap).map(function(key){
var cat=categoryMap[key];
cat.percentage=(total>0?(cat.totalSpend/total)*100:0).toFixed(2);
return cat;
});
return categories;
};
self.calculateMonthlyTrends=function(transactions){
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.date);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1).toString().padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthMap[monthKey].totalSpend+=txn.amount;
if(!monthMap[monthKey].categoryBreakdown[txn.category]){
monthMap[monthKey].categoryBreakdown[txn.category]=0;
}
monthMap[monthKey].categoryBreakdown[txn.category]+=txn.amount;
});
var trends=Object.keys(monthMap).sort().map(function(key){
var trend=monthMap[key];
trend.categoryBreakdown=Object.keys(trend.categoryBreakdown).map(function(cat){
return{category:cat,totalSpend:trend.categoryBreakdown[cat]};
});
return trend;
});
return trends;
};
self.calculateCardWiseSpend=function(transactions){
var cardMap={};
transactions.forEach(function(txn){
if(!cardMap[txn.cardId]){
cardMap[txn.cardId]={cardId:txn.cardId,cardNumber:txn.cardNumber,totalSpend:0,categoryBreakdown:{}};
}
cardMap[txn.cardId].totalSpend+=txn.amount;
if(!cardMap[txn.cardId].categoryBreakdown[txn.category]){
cardMap[txn.cardId].categoryBreakdown[txn.category]=0;
}
cardMap[txn.cardId].categoryBreakdown[txn.category]+=txn.amount;
});
var cards=Object.keys(cardMap).map(function(key){
var card=cardMap[key];
card.categoryBreakdown=Object.keys(card.categoryBreakdown).map(function(cat){
return{category:cat,totalSpend:card.categoryBreakdown[cat]};
});
return card;
});
return cards;
};
}]);
})();