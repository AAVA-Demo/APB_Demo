(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['TransactionApiFactory','$q',function(TransactionApiFactory,$q){
return{
fetchCategorizedTransactions:function(){
return TransactionApiFactory.fetchCategorizedTransactions();
}
};
}]);
})();