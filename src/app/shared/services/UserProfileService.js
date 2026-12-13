(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['ApiGatewayService','$q',function(ApiGatewayService,$q){
var userProfile=null;
this.getUserCards=function(){
var deferred=$q.defer();
if(userProfile){
deferred.resolve(userProfile.cardIds);
}else{
ApiGatewayService.get('/users/profile').then(function(data){
userProfile=data;
deferred.resolve(data.cardIds||[]);
},function(error){
var mockCardIds=['card001','card002','card003','card004','card005'];
deferred.resolve(mockCardIds);
});
}
return deferred.promise;
};
}]);
})();