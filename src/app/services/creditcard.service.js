(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['ApiFactory','$q',function(ApiFactory,$q){
var cachedCards=null;
this.getAllCards=function(){
if(cachedCards){
return $q.resolve(cachedCards);
}
return ApiFactory.get('/cards').then(function(response){
cachedCards=response.data;
return cachedCards;
}).catch(function(error){
return $q.reject(error);
});
};
this.clearCache=function(){
cachedCards=null;
};
}]);
})();