(function(){
'use strict';
angular.module('creditCardApp').service('CategoryClassificationService',[function(){
const CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
const categoryPatterns={'Food & Dining':['restaurant','cafe','coffee','food','dining','bar','pizza','burger'],'Fuel':['gas','fuel','petrol','diesel'],'Shopping':['store','shop','mall','retail','electronics','clothing','amazon','flipkart'],'Travel':['airline','flight','hotel','travel','booking','uber','ola','taxi'],'Entertainment':['cinema','movie','theater','concert','gaming','netflix','spotify'],'Utilities':['electric','water','gas','internet','phone','utility','telecom'],'Healthcare':['hospital','clinic','pharmacy','medical','doctor','health'],'Education':['school','university','college','education','course','training']};
this.classifyTransaction=function(transaction){
if(transaction.category&&CATEGORIES.includes(transaction.category)){
return transaction.category;
}
const merchantLower=transaction.merchantName.toLowerCase();
for(const[category,patterns]of Object.entries(categoryPatterns)){
for(const pattern of patterns){
if(merchantLower.includes(pattern)){
return category;
}
}
}
return'Miscellaneous';
};
this.getCategories=function(){
return CATEGORIES;
};
}]);
})();