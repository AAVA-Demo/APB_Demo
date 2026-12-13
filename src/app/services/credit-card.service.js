(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['ApiFactory','$q',function(ApiFactory,$q){
this.getAllCards=function(){
return ApiFactory.get('/api/cards').then(function(data){
return data.cards||[];
},function(error){
return $q.reject(error);
});
};
}]);
})();