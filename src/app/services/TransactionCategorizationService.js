(function(){
'use strict';
angular.module('creditCardApp').service('TransactionCategorizationService',[function(){
var self=this;
var categoryKeywords={
'Food & Dining':['restaurant','cafe','food','dining','pizza','burger','starbucks','mcdonald'],
'Fuel':['fuel','gas','petrol','shell','bp','exxon','chevron'],
'Shopping':['amazon','walmart','target','shop','store','mall','retail'],
'Travel':['airline','hotel','uber','lyft','taxi','flight','booking','airbnb'],
'Entertainment':['movie','cinema','netflix','spotify','game','concert','theater'],
'Utilities':['electric','water','gas bill','internet','phone','utility'],
'Healthcare':['hospital','pharmacy','doctor','medical','health','clinic'],
'Education':['school','university','course','tuition','book','education']
};
self.categorizeTransaction=function(transaction){
var merchant=(transaction.merchant||'').toLowerCase();
var description=(transaction.description||'').toLowerCase();
for(var category in categoryKeywords){
var keywords=categoryKeywords[category];
for(var i=0;i<keywords.length;i++){
if(merchant.indexOf(keywords[i])!==-1||description.indexOf(keywords[i])!==-1){
return category;
}
}
}
return 'Miscellaneous';
};
}]);
})();