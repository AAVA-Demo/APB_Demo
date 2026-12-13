(function(){
'use strict';
angular.module('creditCardApp.multiCard').service('CardAnalyticsService',['CardDataFactory','$q',function(CardDataFactory,$q){
const self=this;
self.getSpendAnalysis=function(cardId){
const deferred=$q.defer();
const mockAnalysis={
cardId:cardId,
monthlySpend:cardId==='CC001'?1250.50:cardId==='CC002'?3400.75:500.00,
categoryBreakdown:[
{category:'Food & Dining',amount:450.25},
{category:'Fuel',amount:200.00},
{category:'Shopping',amount:350.50},
{category:'Travel',amount:150.00},
{category:'Entertainment',amount:99.75}
],
spendingTrend:[
{month:'Jan',amount:1100},
{month:'Feb',amount:1050},
{month:'Mar',amount:cardId==='CC001'?1250.50:cardId==='CC002'?3400.75:500.00}
]
};
setTimeout(function(){
deferred.resolve(mockAnalysis);
},150);
return deferred.promise;
};
}]);
})();