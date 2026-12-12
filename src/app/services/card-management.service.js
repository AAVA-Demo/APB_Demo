angular.module('creditCardApp').service('cardManagementService', ['creditCardDataFactory', 'userProfileFactory', 'spendAnalysisService', '$q', function(creditCardDataFactory, userProfileFactory, spendAnalysisService, $q) {
this.fetchUserCards = function() {
const deferred = $q.defer();
userProfileFactory.getUserProfile().then(function(profile) {
creditCardDataFactory.getCreditCards(profile.ownedCardIds).then(function(cards) {
const enriched = spendAnalysisService.enrichWithMetrics(cards);
deferred.resolve(enriched);
}, function(error) {
deferred.reject(error);
});
}, function(error) {
deferred.reject(error);
});
return deferred.promise;
};
this.filterCards = function(cards, filterCriteria) {
if (!filterCriteria) return cards;
return cards.filter(function(card) {
if (filterCriteria.cardType && card.cardType !== filterCriteria.cardType) return false;
if (filterCriteria.isActive !== undefined && card.isActive !== filterCriteria.isActive) return false;
return true;
});
};
this.sortCards = function(cards, sortBy) {
if (!sortBy) return cards;
return cards.sort(function(a, b) {
if (sortBy === 'monthlySpend') return b.monthlySpend - a.monthlySpend;
if (sortBy === 'creditLimit') return b.creditLimit - a.creditLimit;
if (sortBy === 'utilizationPercentage') return b.utilizationPercentage - a.utilizationPercentage;
return 0;
});
};
}]);