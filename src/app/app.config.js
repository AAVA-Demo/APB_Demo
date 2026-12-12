(function() {
    'use strict';
    angular.module('creditCardApp').constant('API_CONFIG', {
        baseUrl: 'https://api.creditcard.demo',
        endpoints: {
            creditCards: '/api/creditcards',
            transactions: '/api/transactions'
        }
    }).config(['$routeProvider', function($routeProvider) {
        $routeProvider
            .when('/dashboard', {
                templateUrl: 'src/app/dashboard/dashboard.html',
                controller: 'DashboardController',
                controllerAs: 'vm'
            })
            .when('/transactions', {
                templateUrl: 'src/app/transactions/transaction-list.html',
                controller: 'TransactionController',
                controllerAs: 'vm'
            })
            .when('/transactions/:transactionId', {
                templateUrl: 'src/app/transactions/transaction-detail.html',
                controller: 'TransactionController',
                controllerAs: 'vm'
            })
            .when('/analytics', {
                templateUrl: 'src/app/analytics/analytics-dashboard.html',
                controller: 'AnalyticsController',
                controllerAs: 'vm'
            })
            .otherwise({
                redirectTo: '/dashboard'
            });
    }]).run(['$http', '$window', function($http, $window) {
        const token = $window.localStorage.getItem('authToken');
        if (token) {
            $http.defaults.headers.common['Authorization'] = 'Bearer ' + token;
        }
    }]);
})();