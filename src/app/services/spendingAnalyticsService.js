(function(){
'use strict';
angular.module('creditCardApp').factory('spendingAnalyticsService',['transactionDataService','$q',function(transactionDataService,$q){
function getSummary(dateRange){
if(!dateRange){
var now=new Date();
var sixMonthsAgo=new Date();
sixMonthsAgo.setMonth(now.getMonth()-6);
dateRange={
from:sixMonthsAgo.toISOString().split('T')[0],
to:now.toISOString().split('T')[0]
};
}
return transactionDataService.getTransactions(dateRange).then(function(data){
return data;
});
}
function getCategoryBreakdown(dateRange){
return getSummary(dateRange).then(function(data){
return data.categoryBreakdown||{};
});
}
function getCardWiseSpend(dateRange){
return getSummary(dateRange).then(function(data){
return data.cardWiseSpend||[];
});
}
function getMonthlyTrend(dateRange){
return getSummary(dateRange).then(function(data){
return data.monthlyTrend||[];
});
}
return{
getSummary:getSummary,
getCategoryBreakdown:getCategoryBreakdown,
getCardWiseSpend:getCardWiseSpend,
getMonthlyTrend:getMonthlyTrend
};
}]);
})();