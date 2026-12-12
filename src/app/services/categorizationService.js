(function(){
'use strict';
angular.module('creditCardApp').service('CategorizationService',['SPENDING_CATEGORIES_CONSTANT',function(SPENDING_CATEGORIES_CONSTANT){
var categoryRules={
'Food & Dining':['restaurant','cafe','food','dining','pizza','burger'],
'Fuel':['gas','fuel','petrol','shell','bp'],
'Shopping':['amazon','walmart','target','shop','store','mall'],
'Travel':['airline','hotel','uber','lyft','taxi','flight'],
'Entertainment':['movie','cinema','netflix','spotify','game'],
'Utilities':['electric','water','internet','phone','utility'],
'Healthcare':['hospital','pharmacy','doctor','medical','health'],
'Education':['school','university','course','tuition','book'],
'Miscellaneous':[]
};
this.categorizeTransactions=function(transactions){
return transactions.map(function(txn){
if(txn.category){
return txn;
}
var merchant=(txn.merchant||'').toLowerCase();
var category='Miscellaneous';
for(var cat in categoryRules){
var keywords=categoryRules[cat];
for(var i=0;i<keywords.length;i++){
if(merchant.indexOf(keywords[i])!==-1){
category=cat;
break;
}
}
if(category!=='Miscellaneous')break;
}
txn.category=category;
return txn;
});
};
}]);
})();