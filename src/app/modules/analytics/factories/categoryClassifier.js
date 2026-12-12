(function(){
'use strict';
angular.module('analyticsModule')
.factory('CategoryClassifier',[function(){
const categoryMap={'5411':'Food & Dining','5541':'Fuel','5311':'Shopping','4511':'Travel','7832':'Entertainment','4900':'Utilities','8011':'Healthcare','8211':'Education'};
return{
classifyTransactions:function(transactions){
if(!transactions||transactions.length===0){
return[];
}
return transactions.map(function(txn){
const category=categoryMap[txn.merchantCode]||'Miscellaneous';
return angular.extend({},txn,{category:category});
});
}
};
}]);
})();