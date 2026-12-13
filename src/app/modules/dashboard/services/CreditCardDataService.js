(function(){
'use strict';
angular.module('dashboardModule').service('CreditCardDataService',CreditCardDataService);
CreditCardDataService.$inject=['ApiGatewayService','$q'];
function CreditCardDataService(ApiGatewayService,$q){
var cache={data:null,timestamp:null};
var TTL=300000;
this.getAllCardsSummary=function(){
var now=Date.now();
if(cache.data&&cache.timestamp&&(now-cache.timestamp)<TTL){
return $q.resolve(cache.data);}
return ApiGatewayService.get('/cards/summary').then(function(data){
cache.data=data;
cache.timestamp=now;
return data;}).catch(function(){
return mockCardsSummary();});};
function mockCardsSummary(){
return[{cardId:'1',creditLimit:50000,availableCredit:35000,outstandingAmount:15000},{cardId:'2',creditLimit:30000,availableCredit:20000,outstandingAmount:10000},{cardId:'3',creditLimit:20000,availableCredit:15000,outstandingAmount:5000}];}}
})();