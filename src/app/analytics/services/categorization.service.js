(function(){
'use strict';
angular.module('transactionAnalytics').service('CategorizationService',['$q',function($q){
var self=this;
var categoryKeywords={
'Food & Dining':['restaurant','cafe','food','dining','pizza','burger','starbucks'],
'Fuel':['gas','fuel','petrol','shell','bp','exxon'],
'Shopping':['amazon','walmart','target','shop','store','mall'],
'Travel':['airline','hotel','uber','lyft','taxi','flight','booking'],
'Entertainment':['netflix','spotify','movie','theater','cinema','concert'],
'Utilities':['electric','water','internet','phone','utility','bill'],
'Healthcare':['hospital','pharmacy','doctor','medical','health','cvs'],
'Education':['school','university','college','tuition','education','course'],
'Miscellaneous':[]
};
self.categorizeTransactions=function(transactions){
var categorized=[];
angular.forEach(transactions,function(txn){
var category=self.detectCategory(txn);
txn.category=category;
categorized.push(txn);
});
return categorized;
};
self.detectCategory=function(txn){
if(txn.category&&txn.category!==''){
return txn.category;
}
var merchant=(txn.merchant||'').toLowerCase();
var description=(txn.description||'').toLowerCase();
var text=merchant+' '+description;
for(var cat in categoryKeywords){
var keywords=categoryKeywords[cat];
for(var i=0;i<keywords.length;i++){
if(text.indexOf(keywords[i])>-1){
return cat;
}
}
}
return'Miscellaneous';
};
}]);
})();