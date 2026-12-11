(function(){
'use strict';
angular.module('creditCardModule').factory('UserProfileFactory',['$http','$q',function($http,$q){
const factory={};
const mockProfile={
userId:'user123',
userName:'John Doe',
cardIds:['1','2','3','4','5']
};
factory.getUserProfile=function(){
const deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockProfile));
},200);
return deferred.promise;
};
return factory;
}]);
})();