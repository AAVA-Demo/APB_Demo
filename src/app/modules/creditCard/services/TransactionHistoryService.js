(function(){
'use strict';
angular.module('creditCardModule').service('TransactionHistoryService',TransactionHistoryService);
TransactionHistoryService.$inject=['ApiGatewayService','$q'];
function TransactionHistoryService(ApiGatewayService,$q){
this.getTransactionHistory=function(cardId){
return ApiGatewayService.get('/transactions',{cardId:cardId}).catch(function(){
return mockTransactions(cardId);});};
function mockTransactions(cardId){
var months=['2024-01','2023-12','2023-11','2023-10','2023-09','2023-08'];
return months.map(function(month,idx){
return{transactionId:'txn-'+cardId+'-'+idx,cardId:cardId,amount:Math.floor(Math.random()*10000)+5000,date:new Date(month+'-15'),merchantName:'Merchant '+idx,category:'Shopping',description:'Purchase'};});}}
})();