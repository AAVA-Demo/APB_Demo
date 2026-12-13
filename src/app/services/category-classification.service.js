(function(){
'use strict';
angular.module('creditCardApp').service('CategoryClassificationService',[function(){
const categoryMap={'restaurant':'Food & Dining','gas':'Fuel','store':'Shopping','airline':'Travel','cinema':'Entertainment','electric':'Utilities','pharmacy':'Healthcare','university':'Education'};
this.categorize=function(transaction){
const merchant=(transaction.merchant||'').toLowerCase();
for(const key in categoryMap){
if(merchant.includes(key))return categoryMap[key];
}
return'Miscellaneous';
};
}]);
})();