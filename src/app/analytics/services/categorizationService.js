(function(){
'use strict';
angular.module('transactionAnalytics').service('CategorizationService',[function(){
const self=this;
const categoryKeywords={
'Food & Dining':['restaurant','cafe','food','dining','pizza','burger'],
'Fuel':['fuel','petrol','gas','station'],
'Shopping':['shop','store','mall','retail','amazon','flipkart'],
'Travel':['airline','hotel','travel','booking','uber','ola'],
'Entertainment':['movie','cinema','netflix','spotify','entertainment'],
'Utilities':['electricity','water','utility','bill','telecom'],
'Healthcare':['hospital','pharmacy','medical','health','doctor'],
'Education':['school','college','university','education','course'],
'Miscellaneous':['misc','other']
};
self.categorize=function(transactions){
return transactions.map(function(txn){
if(!txn.category || txn.category===''){
txn.category=self.detectCategory(txn.merchant||txn.description||'');
}
return txn;
});
};
self.detectCategory=function(text){
const lowerText=(text||'').toLowerCase();
for(const category in categoryKeywords){
const keywords=categoryKeywords[category];
for(let i=0;i<keywords.length;i++){
if(lowerText.includes(keywords[i])){
return category;
}
}
}
return 'Miscellaneous';
};
}]);
})();