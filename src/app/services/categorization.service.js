(function(){
'use strict';
angular.module('creditCardApp').service('CategorizationService',[function(){
var self=this;
var categoryRules={
'Food & Dining':['restaurant','cafe','food','dining','grocery'],
'Fuel':['fuel','gas','petrol','station'],
'Shopping':['shop','store','retail','mall','amazon','flipkart'],
'Travel':['airline','hotel','travel','uber','ola','taxi'],
'Entertainment':['movie','cinema','entertainment','netflix','spotify'],
'Utilities':['electric','water','utility','bill','telecom'],
'Healthcare':['hospital','pharmacy','medical','health','doctor'],
'Education':['school','college','university','education','course']
};
self.categorizeTransactions=function(transactions){
return transactions.map(function(txn){
if(txn.category){return txn}
var merchant=(txn.merchantName||'').toLowerCase();
var code=(txn.merchantCode||'').toLowerCase();
var matched='Miscellaneous';
for(var cat in categoryRules){
var keywords=categoryRules[cat];
for(var i=0;i<keywords.length;i++){
if(merchant.indexOf(keywords[i])>-1||code.indexOf(keywords[i])>-1){
matched=cat;
break;
}
}
if(matched!=='Miscellaneous'){break}
}
txn.category=matched;
return txn;
});
};
}]);
})();