(function(){
'use strict';
angular.module('analyticsModule').service('CategorizationService',[function(){
var categoryRules={
'Food & Dining':['restaurant','cafe','food','dining','pizza','burger','starbucks'],
'Fuel':['gas','fuel','petrol','shell','bp','exxon'],
'Shopping':['amazon','walmart','target','shop','store','mall'],
'Travel':['airline','hotel','uber','lyft','travel','booking'],
'Entertainment':['movie','cinema','netflix','spotify','game','entertainment'],
'Utilities':['electric','water','utility','internet','phone','bill'],
'Healthcare':['hospital','pharmacy','doctor','health','medical','clinic'],
'Education':['school','university','college','education','tuition','course'],
'Miscellaneous':[]
};
this.categorizeTransactions=function(transactions){
if(!transactions||transactions.length===0)return[];
return transactions.map(function(txn){
var category='Miscellaneous';
var merchant=(txn.merchant||'').toLowerCase();
var description=(txn.description||'').toLowerCase();
for(var cat in categoryRules){
if(categoryRules.hasOwnProperty(cat)){
var keywords=categoryRules[cat];
for(var i=0;i<keywords.length;i++){
if(merchant.indexOf(keywords[i])!==-1||description.indexOf(keywords[i])!==-1){
category=cat;
break;
}
}
if(category!=='Miscellaneous')break;
}
}
txn.category=category;
return txn;
});
};
}]);
})();