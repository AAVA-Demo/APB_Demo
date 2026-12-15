(function() {
'use strict';
angular.module('creditCardModule').service('CardManagementService', ['CardDataFactory', 'AuthService', '$q', function(CardDataFactory, AuthService, $q) {
var self = this;
self.getUserCards = function() {
var deferred = $q.defer();
AuthService.validateSession().then(function(userId) {
CardDataFactory.fetchCards(userId).then(function(cards) {
deferred.resolve(cards);
}, function(error) {
deferred.reject(error);
});
}, function(error) {
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();