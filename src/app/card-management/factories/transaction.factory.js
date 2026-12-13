(function(){
'use strict';
angular.module('cardManagementModule')
.factory('TransactionFactory',['$http','$q','API_ENDPOINTS',function($http,$q,API_ENDPOINTS){
var factory={};
factory.getCardSpend=function(cardIds){
var deferred=$q.defer();
var mockSpend={};
angular.forEach(cardIds,function(id){
mockSpend[id]=Math.floor(Math.random()*10000)+5000;
});
deferred.resolve(mockSpend);
return deferred.promise;
};
factory.getMonthlyTrend=function(cardId,months){
var deferred=$q.defer();
var trend=[];
for(var i=months-1;i>=0;i--){
var d=new Date();
d.setMonth(d.getMonth()-i);
trend.push({
cardId:cardId,
month:d.getFullYear()+'-'+(d.getMonth()+1<10?'0':'')+(d.getMonth()+1),
totalSpend:Math.floor(Math.random()*15000)+3000,
transactionCount:Math.floor(Math.random()*50)+10,
categoryBreakdown:{'Food':2000,'Fuel':1500,'Shopping':3000}
});
}
deferred.resolve(trend);
return deferred.promise;
};
return factory;
}]);
})();