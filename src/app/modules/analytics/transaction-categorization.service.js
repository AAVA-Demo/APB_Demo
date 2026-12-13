(function(){
'use strict';
angular.module('app.analytics').service('TransactionCategorizationService',TransactionCategorizationService);
TransactionCategorizationService.$inject=['SPENDING_CATEGORIES'];
function TransactionCategorizationService(SPENDING_CATEGORIES){
var categoryKeywords={'Food & Dining':['restaurant','cafe','food','dining','pizza','burger','starbucks'],'Fuel':['gas','fuel','petrol','shell','bp','chevron'],'Shopping':['amazon','walmart','target','shop','store','mall'],'Travel':['airline','hotel','uber','lyft','travel','booking'],'Entertainment':['movie','cinema','netflix','spotify','game','concert'],'Utilities':['electric','water','internet','phone','utility','bill'],'Healthcare':['hospital','pharmacy','doctor','medical','health'],'Education':['school','university','course','tuition','education'],'Miscellaneous':[]};
this.categorizeTransactions=function(transactions){
var categorized=[];
angular.forEach(transactions,function(transaction){
var category=assignCategory(transaction);
transaction.category=category;
categorized.push(transaction);});
return categorized;};
function assignCategory(transaction){
var merchantLower=(transaction.merchantName||'').toLowerCase();
var descriptionLower=(transaction.description||'').toLowerCase();
for(var cat in categoryKeywords){
var keywords=categoryKeywords[cat];
for(var i=0;i<keywords.length;i++){
if(merchantLower.indexOf(keywords[i])!==-1||descriptionLower.indexOf(keywords[i])!==-1){
return cat;}}}
return'Miscellaneous';}
}
})();