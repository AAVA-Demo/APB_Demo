(function(){
'use strict';
angular.module('multiCard.module').service('MultiCardService',['CardRepositoryFactory','AuthService',function(CardRepositoryFactory,AuthService){
var self=this;
self.getUserCards=function(){
return AuthService.verifyUser().then(function(userId){
return CardRepositoryFactory.fetchAllCards(userId);
});
};
}]);
})();