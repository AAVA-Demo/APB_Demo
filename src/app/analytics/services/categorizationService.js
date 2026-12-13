(function(){
'use strict';
angular.module('creditCardApp.analytics').service('categorizationService',[function(){
var self=this;var categoryRules={'Food & Dining':['restaurant','cafe','food','dining','starbucks','mcdonald'],'Fuel':['gas','fuel','petrol','shell','bp','exxon'],'Shopping':['amazon','walmart','target','shop','store','mall'],'Travel':['airline','hotel','uber','lyft','travel','booking'],'Entertainment':['netflix','spotify','movie','theater','cinema','game'],'Utilities':['electric','water','internet','phone','utility','bill'],'Healthcare':['hospital','pharmacy','doctor','medical','health','cvs'],'Education':['school','university','college','education','course','tuition'],'Miscellaneous':[]};self.categorizeTransactions=function(transactions){
return transactions.map(function(txn){
var merchant=(txn.merchant||'').toLowerCase();var description=(txn.description||'').toLowerCase();var category='Miscellaneous';for(var cat in categoryRules){
var keywords=categoryRules[cat];for(var i=0;i<keywords.length;i++){
if(merchant.includes(keywords[i])||description.includes(keywords[i])){
category=cat;break;}}
if(category!=='Miscellaneous')break;}
txn.category=category;return txn;});};}]);
})();