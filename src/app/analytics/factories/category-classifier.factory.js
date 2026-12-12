(function(){
'use strict';
angular.module('app.analytics').factory('CategoryClassifierFactory',[function(){
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
return{
classify:function(transaction){
if(transaction.category&&categories.includes(transaction.category)){
return transaction.category;
}
return 'Miscellaneous';
},
getCategories:function(){
return categories;
}
};
}]);
})();