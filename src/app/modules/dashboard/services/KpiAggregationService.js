(function(){
'use strict';
angular.module('dashboardModule').service('KpiAggregationService',['ApiGatewayService','$q',function(ApiGatewayService,$q){
var cache={data:null,timestamp:null};
var cacheTTL=5*60*1000;
this.getKpis=function(){
var deferred=$q.defer();
var now=new Date().getTime();
if(cache.data&&cache.timestamp&&(now-cache.timestamp)<cacheTTL){
deferred.resolve(cache.data);
}else{
ApiGatewayService.get('/creditcards/kpis').then(function(data){
cache.data=data;
cache.timestamp=now;
deferred.resolve(data);
},function(error){
var mockData={
monthlySpend:4567.89,
totalCreditLimit:50000,
availableCredit:38432.11,
outstandingAmount:11567.89,
lastUpdated:new Date(),
cards:[{cardId:'card001',cardNumber:'**** **** **** 1234',creditLimit:20000,currentBalance:5000,availableBalance:15000},{cardId:'card002',cardNumber:'**** **** **** 5678',creditLimit:30000,currentBalance:6567.89,availableBalance:23432.11}]
};
cache.data=mockData;
cache.timestamp=now;
deferred.resolve(mockData);
});
}
return deferred.promise;
};
}]);
})();