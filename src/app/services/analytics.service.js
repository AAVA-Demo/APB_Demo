(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['ApiFactory','$q',function(ApiFactory,$q){
this.getTransactionData=function(dateRange){
var params={};
if(dateRange){
if(dateRange.startDate)params.startDate=dateRange.startDate;
if(dateRange.endDate)params.endDate=dateRange.endDate;
}
return ApiFactory.get('/transactions',params).then(function(response){
return response.data.transactions||[];
}).catch(function(error){
return $q.reject(error);
});
};
this.aggregateMonthlyTrends=function(transactions){
var monthMap={};
transactions.forEach(function(t){
var date=new Date(t.transactionDate);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1);
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0};
}
monthMap[monthKey].totalSpend+=t.amount;
});
return Object.keys(monthMap).sort().map(function(key){return monthMap[key];});
};
this.aggregateCardWiseSpend=function(transactions){
var cardMap={};
transactions.forEach(function(t){
if(!cardMap[t.cardId]){
cardMap[t.cardId]={cardId:t.cardId,cardName:t.cardName,totalSpend:0};
}
cardMap[t.cardId].totalSpend+=t.amount;
});
return Object.keys(cardMap).map(function(key){return cardMap[key];});
};
this.aggregateCategoryWiseSpend=function(transactions){
var categoryMap={};
var total=0;
transactions.forEach(function(t){
if(!categoryMap[t.category]){
categoryMap[t.category]={category:t.category,amount:0};
}
categoryMap[t.category].amount+=t.amount;
total+=t.amount;
});
return Object.keys(categoryMap).map(function(key){
var cat=categoryMap[key];
cat.percentage=total>0?(cat.amount/total*100).toFixed(2):0;
return cat;
});
};
}]);
})();