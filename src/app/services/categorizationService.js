(function(){
'use strict';
angular.module('creditCardApp')
.service('categorizationService',[function(){
var self=this;
var categoryRules={
'Food & Dining':['restaurant','cafe','food','dining','pizza','burger'],
'Fuel':['fuel','gas','petrol','diesel'],
'Shopping':['shop','store','mall','retail','amazon','flipkart'],
'Travel':['travel','flight','hotel','uber','ola','taxi'],
'Entertainment':['movie','cinema','netflix','spotify','game'],
'Utilities':['electric','water','internet','phone','bill'],
'Healthcare':['hospital','clinic','pharmacy','doctor','medical'],
'Education':['school','college','university','course','book'],
'Miscellaneous':[]
};
self.categorize=function(transactions){
return transactions.map(function(txn){
var category='Miscellaneous';
var merchant=(txn.merchant||'').toLowerCase();
var desc=(txn.description||'').toLowerCase();
for(var cat in categoryRules){
var keywords=categoryRules[cat];
for(var i=0;i<keywords.length;i++){
if(merchant.indexOf(keywords[i])!==-1||desc.indexOf(keywords[i])!==-1){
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