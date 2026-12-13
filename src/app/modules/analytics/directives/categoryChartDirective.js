(function(){
'use strict';
angular.module('creditCardApp').directive('categoryChart',[function(){
return{
restrict:'E',
scope:{chartData:'=',onCategoryClick:'&'},
template:'<canvas id="categoryChart" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
const canvas=element.find('canvas')[0];
let chartInstance=null;
scope.$watch('chartData',function(newData){
if(newData&&newData.length>0){
const labels=newData.map(c=>c.categoryName);
const data=newData.map(c=>c.totalAmount);
const colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
if(chartInstance){
chartInstance.destroy();
}
const ctx=canvas.getContext('2d');
chartInstance=new Chart(ctx,{
type:'bar',
data:{
labels:labels,
datasets:[{
label:'Spending by Category',
data:data,
backgroundColor:colors,
borderColor:colors,
borderWidth:1
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
scales:{yAxes:[{ticks:{beginAtZero:true}}]},
onClick:function(evt,item){
if(item.length>0){
const index=item[0]._index;
const category=newData[index];
scope.onCategoryClick({category:category});
scope.$apply();
}
}
}
});
}
},true);
}
};
}]);
})();