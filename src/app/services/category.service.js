(function(){
'use strict';
angular.module('creditCardApp').service('CategoryService',[function(){
var self=this;
var categoryMap={
'Restaurant':'Food & Dining','Cafe':'Food & Dining','Dining':'Food & Dining',
'Gas':'Fuel','Fuel':'Fuel','Petrol':'Fuel',
'Store':'Shopping','Mall':'Shopping','Shop':'Shopping',
'Airline':'Travel','Hotel':'Travel','Travel':'Travel',
'Cinema':'Entertainment','Theater':'Entertainment','Entertainment':'Entertainment',
'Electric':'Utilities','Water':'Utilities','Internet':'Utilities','Utilities':'Utilities',
'Hospital':'Healthcare','Clinic':'Healthcare','Pharmacy':'Healthcare','Healthcare':'Healthcare',
'University':'Education','School':'Education','College':'Education','Education':'Education'
};
self.classifyTransaction=function(transaction){
if(transaction.category){
return transaction.category;
}
for(var key in categoryMap){
if(transaction.merchantName.indexOf(key)!==-1){
return categoryMap[key];
}
}
return'Miscellaneous';
};
}]);
})();