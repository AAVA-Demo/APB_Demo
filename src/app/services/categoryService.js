(function(){
'use strict';
angular.module('creditCardApp')
.service('CategoryService',[function(){
var self=this;
var categoryRules={
'Food & Dining':['restaurant','cafe','food','dining','pizza','burger','starbucks'],
'Fuel':['gas','fuel','petrol','diesel','shell','bp'],
'Shopping':['shop','store','mall','retail','amazon','flipkart','walmart'],
'Travel':['flight','hotel','travel','airline','booking','airbnb'],
'Entertainment':['movie','cinema','entertainment','netflix','spotify','theater'],
'Utilities':['electric','water','utility','bill','phone','internet'],
'Healthcare':['hospital','pharmacy','health','medical','doctor','clinic'],
'Education':['school','college','university','education','course','udemy'],
'Miscellaneous':[]
};
self.assignCategories=function(transactions){
var categorized=[];
angular.forEach(transactions,function(txn){
var cat='Miscellaneous';
var merchant=(txn.merchantName||txn.merchant||'').toLowerCase();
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