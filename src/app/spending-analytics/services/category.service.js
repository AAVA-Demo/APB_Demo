(function(){
'use strict';
angular.module('spendingAnalyticsModule').service('CategoryService',function(){
var CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var categoryKeywords={
'Food & Dining':['restaurant','grocery','cafe','food','dining'],
'Fuel':['gas','fuel','petrol','shell','exxon'],
'Shopping':['amazon','walmart','store','shop','mall'],
'Travel':['airline','hotel','uber','lyft','airbnb'],
'Entertainment':['movie','spotify','netflix','theater','concert'],
'Utilities':['electric','water','internet','phone','utility'],
'Healthcare':['hospital','pharmacy','doctor','clinic','medical'],
'Education':['university','school','books','tuition','course']
};
this.categorize=function(transaction){
var merchant=(transaction.merchant||'').toLowerCase();
for(var category in categoryKeywords){
var keywords=categoryKeywords[category];
for(var i=0;i<keywords.length;i++){
if(merchant.indexOf(keywords[i])!==-1){
return category;
}
}
}
return'Miscellaneous';
};
});
})();