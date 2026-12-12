(function(){
'use strict';
angular.module('creditCardApp').constant('SPENDING_CATEGORIES',['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous']).service('CategorizationService',['SPENDING_CATEGORIES',function(SPENDING_CATEGORIES){
var self=this;
var categoryRules={'Food & Dining':['restaurant','cafe','food','dining','starbucks','mcdonalds'],'Fuel':['gas','fuel','petrol','shell','bp'],'Shopping':['amazon','walmart','target','shop','store','mall'],'Travel':['airline','hotel','uber','lyft','taxi','booking'],'Entertainment':['movie','cinema','netflix','spotify','game'],'Utilities':['electric','water','internet','phone','utility'],'Healthcare':['hospital','clinic','pharmacy','doctor','health'],'Education':['school','university','college','course','tuition']};
self.categorizeTransactions=function(transactions){
return transactions.map(function(txn){
var category='Miscellaneous';
var merchant=(txn.merchant||'').toLowerCase();
var description=(txn.description||'').toLowerCase();
for(var cat in categoryRules){
var keywords=categoryRules[cat];
for(var i=0;i<keywords.length;i++){
if(merchant.indexOf(keywords[i])!==-1||description.indexOf(keywords[i])!==-1){
category=cat;break;}}
if(category!=='Miscellaneous'){break;}}
return angular.extend({},txn,{category:category});});};
}]);
})();