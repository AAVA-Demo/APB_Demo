(function(){
'use strict';
angular.module('analyticsModule').directive('spendChart',[function(){
return{
restrict:'E',
scope:{data:'=',chartType:'@'},
templateUrl:'src/app/modules/analytics/views/chart-template.html',
link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData){
if(chart){
chart.destroy();
}
var chartConfig=scope.buildChartConfig(newData,scope.chartType);
chart=new Chart(ctx,chartConfig);
}
});
scope.buildChartConfig=function(data,type){
if(type==='category'){
var labels=data.map(function(d){return d.category;});
var values=data.map(function(d){return d.totalSpend;});
return{
type:'bar',
data:{
labels:labels,
datasets:[{label:'Spending by Category',data:values,backgroundColor:'rgba(54,162,235,0.6)',borderColor:'rgba(54,162,235,1)',borderWidth:1}]
},
options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
};
}else if(type==='trend'){
var labels=data.map(function(d){return d.month;});
var values=data.map(function(d){return d.totalSpend;});
return{
type:'line',
data:{
labels:labels,
datasets:[{label:'Monthly Spend Trend',data:values,borderColor:'rgba(75,192,192,1)',backgroundColor:'rgba(75,192,192,0.2)',fill:true}]
},
options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
};
}
return{};
};
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();