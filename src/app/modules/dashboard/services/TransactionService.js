(function(){
'use strict';
angular.module('dashboardModule').service('TransactionService',TransactionService);
TransactionService.$inject=['ApiGatewayService','$q'];
function TransactionService(ApiGatewayService,$q){
this.getMonthlySpend=function(){
return ApiGatewayService.get('/transactions/monthly-spend').catch(function(){
return mockMonthlySpend();});};
function mockMonthlySpend(){
var now=new Date();
var month=now.getFullYear()+'-'+(''+(now.getMonth()+1)).padStart(2,'0');
return{currentMonth:month,totalSpend:45000,transactionCount:87};}}
})();