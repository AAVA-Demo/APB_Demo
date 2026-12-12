(function(){
'use strict';
angular.module('creditCardApp')
.service('CategorizationService',[function(){
var self=this;
var categoryRules={
'Food & Dining':['restaurant','cafe','food','dining','pizza','burger'],
'Fuel':['gas','fuel','petrol','diesel'],
'Shopping':['shop','store','mall','retail','amazon','flipkart'],
'Travel':['flight','hotel','travel','airline','booking'],
'Entertainment':['movie','cinema','entertainment','netflix','spotify'],
'Utilities':['electric','water','utility','bill','phone'],
'Healthcare':['hospital','pharmacy','health','medical','doctor'],
'Education':['school','college','university','education','course'],
'Miscellaneous':[]
};
self.categorize=function(transactions){
var categorized=[];
angular.forEach(transactions,function(txn){
var cat='Miscellaneous';
var merchant=(txn.merchant||txn.merchantName||'').toLowerCase();
for(var category in categoryRules){
var keywords=categoryRules[category];
for(var i=0;i<keywords.length;i++){
if(merchant.indexOf(keywords[i])!==-1){
cat=category;
break;
}
}
if(cat!=='Miscellaneous')break;
}
txn.category=cat;
categorized.push(txn);
});
return categorized;
};
}]);
})();