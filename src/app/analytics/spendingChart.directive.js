(function() {
  'use strict';
  angular.module('creditCardApp').directive('spendingChart', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        chartType: '@'
      },
      template: '<div class="chart-container"></div>',
      link: function(scope, element, attrs) {
        var chartContainer = element.find('.chart-container')[0];
        scope.$watch('data', function(newData) {
          if (newData) {
            $timeout(function() {
              renderChart(newData, scope.chartType);
            }, 0);
          }
        });
        function renderChart(data, chartType) {
          d3.select(chartContainer).selectAll('*').remove();
          var width = chartContainer.offsetWidth || 600;
          var height = 400;
          var margin = { top: 20, right: 30, bottom: 50, left: 60 };
          var svg = d3.select(chartContainer)
            .append('svg')
            .attr('width', width)
            .attr('height', height);
          if (chartType === 'category') {
            renderCategoryChart(svg, data, width, height, margin);
          } else if (chartType === 'trend') {
            renderTrendChart(svg, data, width, height, margin);
          }
        }
        function renderCategoryChart(svg, data, width, height, margin) {
          var x = d3.scaleBand()
            .domain(data.map(function(d) { return d.categoryName; }))
            .range([margin.left, width - margin.right])
            .padding(0.1);
          var y = d3.scaleLinear()
            .domain([0, d3.max(data, function(d) { return d.totalSpent; })])
            .nice()
            .range([height - margin.bottom, margin.top]);
          svg.append('g')
            .attr('transform', 'translate(0,' + (height - margin.bottom) + ')')
            .call(d3.axisBottom(x))
            .selectAll('text')
            .attr('transform', 'rotate(-45)')
            .style('text-anchor', 'end');
          svg.append('g')
            .attr('transform', 'translate(' + margin.left + ',0)')
            .call(d3.axisLeft(y));
          svg.selectAll('.bar')
            .data(data)
            .enter().append('rect')
            .attr('class', 'bar')
            .attr('x', function(d) { return x(d.categoryName); })
            .attr('y', function(d) { return y(d.totalSpent); })
            .attr('width', x.bandwidth())
            .attr('height', function(d) { return y(0) - y(d.totalSpent); })
            .attr('fill', 'steelblue');
        }
        function renderTrendChart(svg, data, width, height, margin) {
          var x = d3.scalePoint()
            .domain(data.map(function(d) { return d.month; }))
            .range([margin.left, width - margin.right]);
          var y = d3.scaleLinear()
            .domain([0, d3.max(data, function(d) { return d.totalSpent; })])
            .nice()
            .range([height - margin.bottom, margin.top]);
          svg.append('g')
            .attr('transform', 'translate(0,' + (height - margin.bottom) + ')')
            .call(d3.axisBottom(x));
          svg.append('g')
            .attr('transform', 'translate(' + margin.left + ',0)')
            .call(d3.axisLeft(y));
          var line = d3.line()
            .x(function(d) { return x(d.month); })
            .y(function(d) { return y(d.totalSpent); });
          svg.append('path')
            .datum(data)
            .attr('fill', 'none')
            .attr('stroke', 'steelblue')
            .attr('stroke-width', 2)
            .attr('d', line);
          svg.selectAll('.dot')
            .data(data)
            .enter().append('circle')
            .attr('class', 'dot')
            .attr('cx', function(d) { return x(d.month); })
            .attr('cy', function(d) { return y(d.totalSpent); })
            .attr('r', 5)
            .attr('fill', 'steelblue');
        }
      }
    };
  }]);
})();