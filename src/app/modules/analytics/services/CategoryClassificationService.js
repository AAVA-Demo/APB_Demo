(function(){
'use strict';
angular.module('analyticsModule').service('CategoryClassificationService',[function(){
var vm=this;
var categoryRules={
'Food & Dining':['restaurant','cafe','food','dining','pizza','burger','starbucks','mcdonald'],
'Fuel':['gas','fuel','petrol','shell','bp','exxon','chevron'],
'Shopping':['amazon','walmart','target','shop','store','mall','retail'],
'Travel':['airline','hotel','uber','lyft','taxi','flight','booking','airbnb'],
'Entertainment':['movie','cinema','netflix','spotify','game','concert','theater'],
'Utilities':['electric','water','internet','phone','utility','bill'],
'Healthcare':['hospital','pharmacy','doctor','medical','health','clinic'],
'Education':['school','university','college','tuition','education','course'],
'Miscellaneous':[]
};
vm.categorize=function(transaction){
var merchant=(transaction.merchant||'').toLowerCase();
var description=(transaction.description||'').toLowerCase();
for(var category in categoryRules){
var keywords=categoryRules[category];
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