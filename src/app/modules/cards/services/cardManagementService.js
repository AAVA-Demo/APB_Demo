(function(){
'use strict';
angular.module('multiCardModule').service('CardManagementService',['CreditCardInfoService','AuthService','$q',function(CreditCardInfoService,AuthService,$q){
this.getUserCards=function(){
var deferred=$q.defer();
AuthService.validateSession().then(function(){
return CreditCardInfoService.getCards();
}).then(function(cards){
deferred.resolve(cards);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();