(function(){
'use strict';
angular.module('creditCardModule').service('SpendAnalysisService',SpendAnalysisService);
SpendAnalysisService.$inject=['TransactionHistoryService','$q'];
function SpendAnalysisService(TransactionHistoryService,$q){
this.getMonthlyTrends=function(cardId){
return TransactionHistoryService.getTransactionHistory(cardId).then(function(transactions){
var grouped={};
transactions.forEach(function(txn){
var month=formatMonth(txn.date);
if(!grouped[month]){
grouped[month]={cardId:cardId,month:month,totalSpend:0,transactionCount:0,categoryBreakdown:[]};
}
grouped[month].totalSpend+=txn.amount;
grouped[month].transactionCount++;});
return Object.keys(grouped).map(function(key){return grouped[key];}).sort(function(a,b){return b.month.localeCompare(a.month);});});};
function formatMonth(date){
var d=new Date(date);
return d.getFullYear()+'-'+(''+(d.getMonth()+1)).padStart(2,'0');}}
})();