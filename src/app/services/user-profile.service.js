(function(){
'use strict';
angular.module('creditCardApp').service('UserProfileService',['$http','$q','AuthService',function($http,$q,AuthService){
const self=this;
self.getUserProfile=function(){
const deferred=$q.defer();
const headers={Authorization:'Bearer '+AuthService.getToken()};
setTimeout(()=>{
const mockProfile={userId:'U001',name:'John Doe',email:'john.doe@example.com',cardIds:['CC001','CC002','CC003']};
deferred.resolve(mockProfile);
},200);
return deferred.promise;
};
}]);
})();