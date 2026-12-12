(function(){
'use strict';
angular.module('spendingAnalytics').service('CategorizationService',function(){
const self=this;
const categoryMap={
'5411':'Food & Dining','5812':'Food & Dining','5814':'Food & Dining',
'5541':'Fuel','5542':'Fuel',
'5311':'Shopping','5651':'Shopping','5691':'Shopping',
'4511':'Travel','3000':'Travel','4722':'Travel',
'7832':'Entertainment','7922':'Entertainment',
'4900':'Utilities',
'8011':'Healthcare','8021':'Healthcare',
'8211':'Education','8220':'Education'
};
const keywordMap={
'restaurant':'Food & Dining','cafe':'Food & Dining','dining':'Food & Dining',
'gas':'Fuel','fuel':'Fuel','petrol':'Fuel',
'store':'Shopping','shop':'Shopping','mall':'Shopping',
'airline':'Travel','hotel':'Travel','travel':'Travel',
'movie':'Entertainment','entertainment':'Entertainment',
'electric':'Utilities','water':'Utilities','utility':'Utilities',
'hospital':'Healthcare','clinic':'Healthcare','pharmacy':'Healthcare',
'school':'Education','university':'Education','college':'Education'
};
self.categorizeTransactions=function(transactions){
const categories={};
let totalSpend=0;
transactions.forEach(function(txn){
let category='Miscellaneous';
if(txn.merchantCode&&categoryMap[txn.merchantCode]){
category=categoryMap[txn.merchantCode];
}else if(txn.merchant||txn.description){
const text=(txn.merchant||txn.description||'').toLowerCase();
for(const key in keywordMap){
if(text.indexOf(key)!==-1){
category=keywordMap[key];
break;
}
}
}
if(!categories[category]){
categories[category]={category:category,totalAmount:0,transactionCount:0};
}
categories[category].totalAmount+=txn.amount||0;
categories[category].transactionCount++;
totalSpend+=txn.amount||0;
});
const categorySpending=Object.keys(categories).map(function(key){
const cat=categories[key];
cat.percentage=(totalSpend>0?(cat.totalAmount/totalSpend*100):0);
return cat;
});
return{categorySpending:categorySpending,totalSpend:totalSpend};
};
});
})();