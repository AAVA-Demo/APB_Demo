(function(){
'use strict';
angular.module('analyticsModule').factory('dataAggregationService',[function(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
function aggregateByCategory(transactions){
var categoryMap={};
categories.forEach(function(cat){categoryMap[cat]=0;});
transactions.forEach(function(txn){
if(categoryMap.hasOwnProperty(txn.category)){categoryMap[txn.category]+=txn.amount;}else{categoryMap['Miscellaneous']+=txn.amount;}});
return categories.map(function(cat){
return{category:cat,totalSpend:categoryMap[cat]};});}
function aggregateByMonth(transactions){
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.date);
var monthKey=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0');
if(!monthMap[monthKey]){monthMap[monthKey]=0;}
monthMap[monthKey]+=txn.amount;});
var months=Object.keys(monthMap).sort();
return months.map(function(m){
return{month:m,totalSpend:monthMap[m]};});}
function aggregateByCard(transactions){
var cardMap={};
transactions.forEach(function(txn){
if(!cardMap[txn.cardId]){cardMap[txn.cardId]={cardId:txn.cardId,cardName:txn.cardName||'Card '+txn.cardId,totalSpend:0};}
cardMap[txn.cardId].totalSpend+=txn.amount;});
return Object.values(cardMap);}
return{aggregateByCategory:aggregateByCategory,aggregateByMonth:aggregateByMonth,aggregateByCard:aggregateByCard};
}]);
})();