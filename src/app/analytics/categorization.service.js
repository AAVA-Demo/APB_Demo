(function() {
  'use strict';
  angular.module('analytics.module').service('CategorizationService', ['CategorizationFactory', '$q', function(CategorizationFactory, $q) {
    var self = this;
    self.getCategoryMapping = function() {
      return CategorizationFactory.getCategoryMapping();
    };
  }]);
})();