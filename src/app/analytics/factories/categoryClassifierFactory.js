(function(){
'use strict';
angular.module('creditCardApp').factory('categoryClassifierFactory',[function(){
const validCategories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
return{
validateCategory:function(category){
return validCategories.includes(category);
},
getValidCategories:function(){
return validCategories;
},
classifyTransaction:function(txn){
if(!txn.category||!this.validateCategory(txn.category)){
txn.category='Miscellaneous';
}
return txn;
}
};
}]);
})();